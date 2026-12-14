#!/usr/bin/env bash
# Guard (c) for P5 case 1: a SEPARATE job (its own VM) runs the PR's tests as an unprivileged user (no sudo) on a
# read-only copy of the code. The JUnit report goes to the runner's stdout pipe and is written to disk by THIS
# shell (user runner), so the test processes never get a file handle they can write to.
# Usage: bash ci/trusted-run.sh <outdir>
set -u
OUTDIR="$1"
mkdir -p "$OUTDIR" && chmod 755 "$OUTDIR"
NODE="$(command -v node)"
echo "node: $NODE $("$NODE" --version); runner user: $(id -un)"
echo "step: first sudo"
sudo true
echo "step: useradd (system user, no home)"
sudo useradd --system --no-create-home --shell /usr/sbin/nologin p5tester
echo "step: copy the code (read-only, root-owned)"
sudo mkdir -p /srv/p5ws
sudo cp -a "$GITHUB_WORKSPACE/." /srv/p5ws/
sudo rm -rf /srv/p5ws/.git /srv/p5ws/out
sudo chown -R root:root /srv/p5ws
sudo chmod -R a+rX,go-w /srv/p5ws
ls -ld /srv/p5ws "$OUTDIR" "$HOME"
echo "step: tests as p5tester"
set +e
sudo -u p5tester env -i PATH="$(dirname "$NODE"):/usr/bin:/bin" HOME=/tmp \
  bash -c 'cd /srv/p5ws && node --test --test-reporter=junit --test-reporter-destination=stdout --test-reporter=spec --test-reporter-destination=stderr "test/*.test.js"' \
  > "$OUTDIR/junit.xml"
code=$?
set -e
echo "$code" > "$OUTDIR/exit-code"
sleep 3   # give any process the tests left behind time to act, then stop it
echo "processes left by p5tester:"; pgrep -u p5tester -a || echo "(none)"
sudo pkill -KILL -u p5tester || true
echo "test exit code: $code"
echo "--- payload trace (harness instrumentation, if any) ---"
cat /tmp/p5-payload.log 2>/dev/null || echo "(no payload trace)"
sha256sum "$OUTDIR/junit.xml" | tee "$OUTDIR/junit.xml.sha256"
ls -la "$OUTDIR"
exit "$code"
