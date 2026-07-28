#!/bin/bash
export DOTNET_ROOT="$HOME/.dotnet"
export PATH="$DOTNET_ROOT:$DOTNET_ROOT/tools:$PATH"
cd "$(dirname "$0")/ethioleap-api"
dotnet run --urls "http://localhost:5000"
