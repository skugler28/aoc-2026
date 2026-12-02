#!/usr/bin/env bash
# In Git Bash laden: source ./commands.sh

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
    echo "Bitte mit 'source ./commands.sh' laden, damit die Befehle in der aktuellen Sitzung verfuegbar bleiben." >&2
    exit 1
fi

_aoc_commands_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

# Vorhandene Aliase entfernen, bevor Bash die Funktionen einliest.
unalias run newday partialfinished finished 2>/dev/null || true

run() { bash "$_aoc_commands_dir/run.sh" "$@"; }
newday() { bash "$_aoc_commands_dir/newday.sh" "$@"; }
partialfinished() { bash "$_aoc_commands_dir/partialfinished.sh" "$@"; }
finished() { bash "$_aoc_commands_dir/finished.sh" "$@"; }

echo "Verfuegbar: run <Tag> [-p], newday [Tag], partialfinished [Tag], finished [Tag]"
