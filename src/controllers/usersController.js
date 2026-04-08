import * as userService from '../services/usersServices.js';

export const getObtenerTodosLosUsuarios = async (req, res, next) => {
  try {
    const result = await userService.getAllUsers();
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getObtenerPorEmail = async (req, res, next) => {
  try {
    const { email } = req.params;
    const result = await userService.getUserByEmail(email);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getBuscarNombre = async (req, res, next) => {
  try {
    const { nombre } = req.params;
    const result = await userService.getByName(nombre);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const postCrearUsuario = async (req, res, next) => {
  try {
    // Extraemos los datos enviados en el body
    const { nombre, documento, carnet, email, contrasenia } = req.body;

    // Llamamos al servicio que maneja la inserción en la BD
    const newUser = await userService.createUser(nombre, documento, carnet, email, contrasenia);

    // Respondemos con el usuario recién creado
    res.status(201).json(newUser);
  } catch (err) {
    return next(err);
  }
};

export const putActualizarUsuario = async (req, res, next) => {
  try {
    const usuario = { id_usuario: req.params.id_usuario, ...req.body };
    const result = await userService.updateUser(usuario);
    res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
};

export const deleteEliminarUsuario = async (req, res, next) => {
  try {
    const { id_usuario } = req.params;
    const result = await userService.deleteUser(id_usuario);
    res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
};