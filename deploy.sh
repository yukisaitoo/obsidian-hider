#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PLUGIN_ID="$(node -p 'require(process.argv[1]).id' "$ROOT_DIR/manifest.json")"
ENV_FILE="$ROOT_DIR/.env"
BUILD_DIR="$ROOT_DIR/dist"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "No .env file found. Create one with: cp .env.example .env"
  echo "then set VAULT_PATH inside it."
  exit 1
fi

# shellcheck disable=SC1090
source "$ENV_FILE"

if [[ -z "${VAULT_PATH:-}" || "$VAULT_PATH" == "/absolute/path/to/your/obsidian/vault" ]]; then
  echo "VAULT_PATH is not set. Edit .env and point it at your vault folder."
  exit 1
fi

if [[ ! -d "$VAULT_PATH" ]]; then
  echo "Vault folder does not exist: $VAULT_PATH"
  exit 1
fi

CONFIG_DIR="${CONFIG_DIR:-.obsidian}"

if [[ ! -d "$VAULT_PATH/$CONFIG_DIR" ]]; then
  echo "'$VAULT_PATH' is not an Obsidian vault (no $CONFIG_DIR folder inside)."
  echo "If it uses a custom config folder, set CONFIG_DIR in .env."
  exit 1
fi

if [[ ! -f "$BUILD_DIR/main.js" ]]; then
  echo "No built main.js in $BUILD_DIR."
  echo "Run 'npm run build' first, or 'npm run deploy' which builds for you."
  exit 1
fi

NEWER_THAN_BUILD="$(find "$ROOT_DIR/src" -newer "$BUILD_DIR/main.js" -print -quit)"
if [[ -n "$NEWER_THAN_BUILD" ]]; then
  echo "Warning: ${NEWER_THAN_BUILD#"$ROOT_DIR/"} is newer than dist/main.js, so the build may be stale."
  echo "Run 'npm run deploy' to build first."
  echo ""
fi

DEST_DIR="$VAULT_PATH/$CONFIG_DIR/plugins/$PLUGIN_ID"

# Like the plugin itself, never write through a symlink (e.g. a dev checkout).
for p in "$DEST_DIR" "$DEST_DIR/main.js" "$DEST_DIR/manifest.json" "$DEST_DIR/styles.css"; do
  if [[ -L "$p" ]]; then
    echo "Refusing to deploy: $p is a symlink to $(readlink "$p")."
    echo "Remove the link, or build in that checkout instead."
    exit 1
  fi
done

mkdir -p "$DEST_DIR"

cp -f "$BUILD_DIR/main.js"      "$DEST_DIR/main.js"
cp -f "$ROOT_DIR/manifest.json" "$DEST_DIR/manifest.json"
cp -f "$ROOT_DIR/styles.css"    "$DEST_DIR/styles.css"

echo "Deployed '$PLUGIN_ID' to $DEST_DIR."
echo ""
echo "Reload it to pick up the new build:"
echo "  obsidian plugin:reload id=$PLUGIN_ID"
echo "or turn it off and on in Settings > Community plugins."
