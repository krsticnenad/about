#!/bin/bash

# This script detects the local machine's IP address and sets the PUBLIC_API_URL
# environment variable in a .env file accordingly. It handles cross-platform 
# differences between Linux, macOS, and Windows (Git Bash).
#
# - Creates .env if it doesn't exist
# - Updates or adds PUBLIC_API_URL with "http://<local_ip>:<port>"
# - Grants execution permissions to 'set-env.sh' if needed (Linux/macOS)

OS=$(uname -s)

set_permissions_linux_macos() {
  if [ ! -x "./set-env.sh" ]; then
    echo "Granting execution permissions to the script..."
    chmod +x ./set-env.sh
  fi
}

get_ip_linux_macos() {
  LOCAL_IP=$(ifconfig | grep -w 'inet' | grep -v '127.0.0.1' | awk '{print $2}' | head -n 1)
}

get_ip_windows() {
  LOCAL_IP=$(ipconfig | findstr /i "IPv4" | sed 's/^.*: //g' | head -n 1)
}

ensure_newline_at_end() {
  if [ -s .env ]; then
    tail -c1 .env | read -r _ || echo >> .env
  fi
}

set_env_var() {
  local var_name=$1
  local var_value=$2

  if grep -q "^$var_name=" .env 2>/dev/null; then
    if [[ "$OS" == "Darwin" ]]; then
      sed -i '' "s|^$var_name=.*|$var_name=$var_value|" .env
    else
      sed -i "s|^$var_name=.*|$var_name=$var_value|" .env
    fi
  else
    ensure_newline_at_end
    echo "$var_name=$var_value" >> .env
  fi
}

set_env_file() {
  [ ! -f .env ] && echo ".env file not found. Creating one..." && touch .env
  set_env_var "PUBLIC_API_URL" "$API_URL"
  echo "✅ PUBLIC_API_URL set to $API_URL"
}

if [[ "$OS" == "Linux" || "$OS" == "Darwin" ]]; then
  get_ip_linux_macos
elif [[ "$OS" == MINGW64_NT* || "$OS" == CYGWIN* ]]; then
  get_ip_windows
fi

if [ -z "$LOCAL_IP" ]; then
  echo "Could not determine local IP address."
  exit 1
fi

PORT=3000
API_URL="http://$LOCAL_IP:$PORT"

set_env_file
