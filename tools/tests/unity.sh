#!/bin/sh
# The Unity port's part of the bug hunt: everything that can be checked without Unity itself.
#   sh tools/tests/unity.sh <out dir> [unity repo]     (needs .NET 8: apt-get install -y dotnet-sdk-8.0, and server/ on localhost:8787)
# 1. the whole game compiles  2. game rules, saves, towns and world building match the web game  3. web and Unity players share a world, each hosting once
OUT=${1:?out dir}; WEB=$(cd "$(dirname "$0")/../.." && pwd); U=${2:-$WEB/../sprayville-unity}; mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd); cd "$U" || exit 1
export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
dotnet build tests/Unity.Compile -v q > "$OUT/compile.log" 2>&1; echo "compile exit $?"
dotnet build tests/Core.Tests -v q > "$OUT/build.log" 2>&1 && dotnet build tools/crossplay -v q >> "$OUT/build.log" 2>&1; echo "build exit $?"
t(){ n=$1; shift; "$@" > "$OUT/$n.log" 2>&1; echo "$n exit $?"; }
T="dotnet test tests/Core.Tests --no-build --logger console;verbosity=normal"
t world timeout 1500 $T --filter "FullyQualifiedName~Gen14Tests" &
( t rules timeout 900 $T --filter "FullyQualifiedName!~Gen14Tests"; t host timeout 200 node tools/crossplay/run.js host http://localhost:8787 "$WEB"; t join timeout 200 node tools/crossplay/run.js join http://localhost:8787 "$WEB" ) &
wait
grep -hE "^ +(Failed|Passed:|Failed:)|^FAIL|ALL GOOD|FAILED| error CS" "$OUT"/*.log
