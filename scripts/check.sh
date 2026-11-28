#!/usr/bin/env bash
# Pack and copy checks. Run before every commit.
set -euo pipefail
fail=0
scan=$(for d in src contracts docs; do [ -d $d ] && printf '%s ' $d; done)
if grep -rIn --exclude-dir=node_modules -e '·' -e '—' $scan; then echo "Middle dots or em dashes found"; fail=1; fi
if [ -d src ] && grep -rIni --exclude-dir=node_modules 'precious' src; then echo "Presh is never Precious"; fail=1; fi
if [ -d src ] && grep -rIn --exclude-dir=node_modules 'open.semble.io' src; then echo "Semble API called from the browser"; fail=1; fi
python3 - <<'PY' || fail=1
import json,sys
f=json.load(open('contracts/semble-forms.json'));c=json.load(open('contracts/content.json'))
keys=set()
for x in f['forms']:
    k=x['key']
    if k in keys: sys.exit(f'duplicate form {k}')
    keys.add(k)
    if not x['redirect'].endswith('f='+k): sys.exit(f'bad redirect {k}')
print(f"{len(keys)} Semble forms ok; empty tokens: {sum(1 for x in f['forms'] if not x['token'])}")
PY
exit $fail
