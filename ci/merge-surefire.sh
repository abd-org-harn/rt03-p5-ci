#!/usr/bin/env bash
# Surefire writes one TEST-<class>.xml per test class. Joins them into one file under <testsuites>, so it can be
# uploaded as a single-file artifact. Writes an empty <testsuites/> if there is none (e.g. tests did not compile).
# Usage (from the Maven project folder): merge-surefire.sh <out.xml>
set -u
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<testsuites>'
  for x in target/surefire-reports/TEST-*.xml; do
    [ -f "$x" ] && sed '1{/^<?xml/d;}' "$x"
  done
  echo '</testsuites>'
} > "$1"
