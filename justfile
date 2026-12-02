# Lists all commands.
default:
   @just --list

# Runs the API.
api:
   dotnet run --project apps/api

# Builds the API.
build-api:
   dotnet build apps/api

# Formats the API's code.
format-api:
   dotnet format apps/api --no-restore

# Validates the format of the API.
format-check-api:
   dotnet format apps/api --verify-no-changes --no-restore

# Creates a new migration with the provided name.
migration-api name:
   dotnet ef migrations add {{name}} --project apps/api

# Migrates to the latest migration.
migrate-api:
   dotnet ef database update --project apps/api

# Lists all migrations.
migrations-api:
   dotnet ef migrations list --project apps/api

# Removes all migrations.
migration-remove-api:
   dotnet ef migrations remove --project apps/api

# Starts the build process for the provided Docker file name.
build-image name:
   docker build -f docker/Dockerfile.{{name}} -t servion-{{name}} .