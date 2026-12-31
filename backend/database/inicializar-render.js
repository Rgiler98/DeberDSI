const fs = require('node:fs');
const { Pool } = require('pg');

async function iniciar() {
  const url = new URL(process.env.RENDER_DATABASE_URL);

  if (!url.hostname.endsWith('.render.com') || url.pathname !== '/rescates' || url.username === 'rescate_user') {
    throw Object.assign(new Error(), { code: 'VERIFICAR_NUEVA_URL' });
  }

  url.searchParams.set('sslmode', 'verify-full');

  const pool = new Pool({
    connectionString: url.toString(),
    connectionTimeoutMillis: 15000
  });

  try {
    const sql = fs.readFileSync('database/schema.sql', 'utf8').replace(/^\uFEFF/, '');

    await pool.query(sql);

    await pool.query(`
      INSERT INTO public.rescates
      (titulo, descripcion, categoria, urgencia, estado, ubicacion)
      SELECT * FROM (VALUES
        ('Max', 'Caso de demostracion', 'Perro', 'Media', 'Rescatado', 'Santa Ana'),
        ('Luna', 'Atencion veterinaria', 'Gato', 'Alta', 'En Tratamiento', 'Lodana'),
        ('Rocky', 'Adopcion responsable', 'Perro', 'Baja', 'Adoptado', 'Ayacucho')
      ) AS datos
      WHERE NOT EXISTS (SELECT 1 FROM public.rescates);
    `);

    const resultado = await pool.query('SELECT id, titulo, categoria, urgencia, estado FROM public.rescates');

    console.log('Base de datos conectada correctamente.');
    console.table(resultado.rows);
  } finally {
    await pool.end();
  }
}

iniciar().catch(error => {
  console.error('Error:', error.code || error.name);
  process.exitCode = 1;
});
