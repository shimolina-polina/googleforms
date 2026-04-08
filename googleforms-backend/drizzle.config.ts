import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    schema: './src/db/schema.ts',
    out:    './drizzle',        // сюда складываются SQL-файлы миграций
    dialect: 'sqlite',
    dbCredentials: { url: 'app.db' },
})