import { pool } from '../db.js';
 
import bcrypt from 'bcryptjs';
 

export const getAllUsers = async () => {
  // Ejecutamos consulta SQL
  const result = await pool.query('SELECT * FROM doc.usuarios');
  // Devolvemos los resultados
  return result.rows;
};
 

export const getUserByEmail = async (email) => {
  const result = await pool.query(
    'SELECT * FROM doc.usuarios WHERE email=$1',
    [email]
  );
  return result.rows;
};
 

export const getByName = async (nombre) => {
  const result = await pool.query(
    'SELECT * FROM doc.usuarios WHERE nombre ILIKE $1',
    [`%${nombre}%`]
  );
  return result.rows;
};
 

export const createUser = async (nombre, documento, carnet, email, contrasenia) => {
  // Número de salt rounds (cost). 10 es un valor razonable para desarrollo.
  const SALT_ROUNDS = 10;
 
  // Generamos el salt de bcrypt (hash salado internamente)
  // bcrypt.genSaltSync devuelve el salt de forma síncrona
  const salt = bcrypt.genSaltSync(SALT_ROUNDS);
 
  // Generamos el hash a partir de la contraseña y el salt
  const contraseniaHashed = bcrypt.hashSync(contrasenia, salt);
 
  // Definimos la consulta SQL con parámetros
  const query = `INSERT INTO doc.usuarios
    (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
    VALUES ($1, $2, $3, $4, $5, 'N', null, 'A') RETURNING *`;
 
  // Ejecutamos la consulta de inserción con parámetros seguros
  const result = await pool.query(query, [nombre, documento, carnet, email, contraseniaHashed]);
 
  // Retornamos el nuevo usuario creado
  return result.rows[0];
};
 

export const updateUser = async (usuario) => {
  const { id_usuario, nombre, documento, carnet, email } = usuario;
  const result = await pool.query(
    `UPDATE doc.usuarios
     SET nombre=$1, documento=$2, carnet=$3, email=$4
     WHERE id_usuario=$5 RETURNING *`,
    [nombre, documento, carnet, email, id_usuario]
  );
  return result.rows[0];
};
 

export const deleteUser = async (id_usuario) => {
  // Verificamos si el usuario existe
  const usuarioAEliminar = await pool.query(
    'SELECT * FROM doc.usuarios WHERE id_usuario=$1',
    [id_usuario]
  );
 
  // Si no existe, lanzamos un error
  if (usuarioAEliminar.rowCount === 0) throw new Error('Usuario no encontrado');
 
  // Si existe, ejecutamos la sentencia DELETE
  const result = await pool.query(
    'DELETE FROM doc.usuarios WHERE id_usuario=$1',
    [id_usuario]
  );
 
  // Confirmamos la eliminación
  return { message: 'Usuario eliminado correctamente', usuario: usuarioAEliminar.rows[0] };
};