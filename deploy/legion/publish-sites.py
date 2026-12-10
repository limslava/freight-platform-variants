#!/usr/bin/env python3
"""Publish only the two public static trees from GitHub main."""

import fcntl
import hashlib
import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path


PROJECT = Path('/home/vladislav/freight-platform-sites/deploy/legion')
PUBLIC = PROJECT / 'github-public'
VERSIONS = PUBLIC / 'versions'
CONTROL = Path('/home/vladislav/.local/lib/freight-sites-publish')
REPOSITORY = 'https://github.com/limslava/freight-platform-variants.git'
DOMAINS = {
    'movibids': ('movibids.com', 'www.movibids.com', 'movibids.ru', 'www.movibids.ru'),
    'frevigo': ('frevigo.com', 'www.frevigo.com', 'frevigo.pro', 'www.frevigo.pro'),
}
MAX_BYTES = 100 * 1024 * 1024


def run(*command, timeout=20):
    return subprocess.check_output(command, timeout=timeout)


def git(*command, timeout=20):
    return run('/usr/bin/git', '--git-dir=' + str(CONTROL / 'cache.git'), *command, timeout=timeout)


def latest_commit():
    git('-c', 'http.followRedirects=false', 'fetch', '--quiet', '--no-tags', '--depth=1',
        REPOSITORY, '+refs/heads/main:refs/remotes/origin/main', timeout=45)
    return git('rev-parse', 'refs/remotes/origin/main^{commit}').decode().strip()


def export(commit, directory):
    entries = git('ls-tree', '-rz', '-l', commit, '--', 'sites/movibids/', 'sites/frevigo/')
    total = 0
    for entry in entries.rstrip(b'\0').split(b'\0'):
        if not entry:
            continue
        info, path = entry.split(b'\t', 1)
        mode, kind, oid, size = info.split()
        parts = path.decode('utf-8').split('/')
        if (kind != b'blob' or mode not in (b'100644', b'100755')
                or len(parts) < 3 or parts[0] != 'sites' or parts[1] not in DOMAINS
                or any(not part or part.startswith('.') or '\\' in part for part in parts)):
            raise ValueError(f'Unsupported static file: {path!r}')
        total += int(size)
        if total > MAX_BYTES:
            raise ValueError('Static files exceed 100 MiB in total')
        destination = directory.joinpath(*parts[1:])
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(git('cat-file', 'blob', oid.decode()))
    for brand in DOMAINS:
        index = directory / brand / 'index.html'
        if not index.is_file() or not index.stat().st_size:
            raise ValueError(f'Missing or empty sites/{brand}/index.html')


def switch(target):
    scratch = PUBLIC / '.switch'
    scratch.unlink(missing_ok=True)
    scratch.symlink_to(target, target_is_directory=True)
    scratch.replace(PUBLIC / 'current')


def verify(directory):
    for brand, domains in DOMAINS.items():
        index = (directory / brand / 'index.html').read_bytes()
        for domain in domains:
            body = run('/usr/bin/curl', '-fsS', '--max-time', '6', '--max-filesize', str(MAX_BYTES),
                       '-H', 'Cache-Control: no-cache', f'https://{domain}/')
            if hashlib.sha256(body).digest() != hashlib.sha256(index).digest():
                raise ValueError(f'Unexpected homepage on {domain}')


def mark_failed(commit):
    (CONTROL / 'failed').write_text(commit + '\n', encoding='ascii')


def publish():
    if (CONTROL / 'paused').exists():
        return
    commit = latest_commit()
    current = PUBLIC / 'current'
    previous = current.readlink()
    target = Path('versions') / commit
    failed = CONTROL / 'failed'
    if previous == target or (failed.exists() and failed.read_text(encoding='ascii').strip() == commit):
        return
    release = PUBLIC / target
    if not release.exists():
        staging = Path(tempfile.mkdtemp(prefix='staging-', dir=VERSIONS))
        try:
            export(commit, staging)
            staging.chmod(0o755)
            staging.rename(release)
        except (ValueError, UnicodeError):
            mark_failed(commit)
            raise
        finally:
            if staging.exists():
                shutil.rmtree(staging)
    switch(target)
    try:
        for attempt in range(2):
            try:
                verify(release)
                break
            except (ValueError, subprocess.SubprocessError):
                if attempt == 1:
                    raise
                time.sleep(2)
    except BaseException:
        switch(previous)
        mark_failed(commit)
        print(f'Rolled back {commit} to {previous}', flush=True)
        raise
    failed.unlink(missing_ok=True)
    print(f'Published {commit} (previous: {previous})', flush=True)


if __name__ == '__main__':
    os.umask(0o022)
    with (CONTROL / 'publish.lock').open('a') as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            pass
        else:
            publish()
