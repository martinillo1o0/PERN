import { Router } from "express";
import { createProduct, getAllProducts, getOneProduct, patchProducts, updateProduct } from "./handlers/product";
import { createPet } from "./handlers/pets";
const router = Router();

/**
 * @swagger
 * /api/product:
 *   get:
 *     summary: Obtener todos los productos
 *     description: Devuelve un listado de todos los productos registrados en la base de datos PostgreSQL.
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Productos obtenidos correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: Taocs de mamifero
 *                   price:
 *                     type: number
 *                     example: 15
 *                   availability:
 *                     type: boolean
 *                     example: true
 *       500:
 *         description: Error interno al obtener los productos.
 */

// GET ALL
router.get("/product",getAllProducts);
/**
 * @swagger
 * /api/product/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     description: Busca un producto registrado mediante su identificador.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Identificador único del producto.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 5
 *     responses:
 *       200:
 *         description: Producto encontrado correctamente.
 *         content:
 *           application/json:
 *             example:
 *               id: 5
 *               name: Tacos de mamifero
 *               price: 15
 *               availability: true
 *       400:
 *         description: El ID proporcionado no es válido.
 *       404:
 *         description: Producto no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */

//GET ONE
router.get("/product/:id",getOneProduct);
/**
 * @swagger
 * /api/product:
 *   post:
 *     summary: Crear un nuevo producto
 *     description: Registra un nuevo producto en la base de datos PostgreSQL.
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: Tacos de mamifero
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 exclusiveMinimum: true
 *                 example: 15
 *               availability:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Producto creado correctamente.
 *         content:
 *           application/json:
 *             example:
 *               id: 1
 *               name: Tacos de mamifero
 *               price: 15
 *               availability: true
 *       400:
 *         description: Los datos proporcionados no son válidos.
 *       500:
 *         description: Error interno al crear el producto.
 */

// POST
router.post("/product",createProduct);
/**
 * @swagger
 * /api/product/{id}:
 *   put:
 *     summary: Actualizar un producto existente
 *     description: Actualiza el nombre, precio y disponibilidad de un producto.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Identificador único del producto.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - availability
 *             properties:
 *               name:
 *                 type: string
 *                 example: Tacos de mamifero especiales
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 exclusiveMinimum: true
 *                 example: 25
 *               availability:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *         content:
 *           application/json:
 *             example:
 *               id: 1
 *               name: Tacos de mamifero especiales
 *               price: 25
 *               availability: true
 *       400:
 *         description: El ID o los datos proporcionados no son válidos.
 *       404:
 *         description: Producto no encontrado.
 *       500:
 *         description: Error interno al actualizar el producto.
 */

// PUT
router.put("/product/:id",updateProduct);
/**
 * @swagger
 * /api/product/{id}:
 *   patch:
 *     summary: Actualizar la disponibilidad de un producto
 *     description: Modifica exclusivamente el estado de disponibilidad de un producto sin alterar su nombre ni su precio.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Identificador único del producto.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required:
 *               - availability
 *             properties:
 *               availability:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Disponibilidad actualizada correctamente.
 *         content:
 *           application/json:
 *             example:
 *               id: 1
 *               name: Tacos de mamifero
 *               price: 15
 *               availability: false
 *       400:
 *         description: Datos inválidos o intento de modificar campos no permitidos.
 *       404:
 *         description: Producto no encontrado.
 *       500:
 *         description: Error interno al actualizar la disponibilidad.
 */

// PATCH
router.patch("/product/:id",patchProducts);

// DELETE
router.delete("/", (req, res) => {
    res.send("Desde DELETE");
});



/////////////////////PETS
router.get("/pets", (req, res) => {
    res.send("Desde pets get");
});

//POST
router.post("/pets",createPet);

export default router;
