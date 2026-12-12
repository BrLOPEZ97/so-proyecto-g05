#!/bin/bash
#Script grafico G05
listar() {
if [ -d "$1" ]; then
for f in "$1"/*; do
echo "$f"
done
fi
}
date
listar "$HOME"
read -p "Enter..."
