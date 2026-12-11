#!/bin/bash
#Script CLI con validaciones - G05
if [ $# -lt 1 ]; then
echo "Error: falta directorio. Uso: $0 <ruta>"
exit 1
fi
revisar() {
for f in "$1"/*; do
[ -e "$f" ] && ls -ld "$f"
done
}
date
echo "Auditando : $1"
revisar "$1"

