import Product from "../models/Product.model";
import { check, validationResult } from "express-validator";
import { Request, Response } from "express";


export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll();
        return res.status(200).json(products);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error al obtener los productos" });
    }
}


export const getOneProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        return res.status(200).json(product);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error al obtener el producto" });
    }
}


export const createProduct = async (req: Request, res: Response) => {
    try {

        //Las validaciones logicamente son antes de crear el productoo
        await check('name')
            .notEmpty().withMessage('El nombre del producto no puede ir vacio')
            .run(req);
        await check('price')
            .isNumeric().withMessage('Valor no valido')
            .notEmpty().withMessage('El precio del producto no puede ir vacio')
            .custom(value => value > 0).withMessage('El precio no puede ser menor a 0')
            .run(req);




        //Indicacion de errores
        let errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }


        //Creacion del producto
        const product = await Product.create(req.body);
        return res.status(201).json(product);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error al crear el producto"
        });
    }



}


export const updateProduct = async (req: Request, res: Response) => {
    try {
        await check("id")
            .isInt({ min: 1 }).withMessage("El ID debe ser un entero positivo")
            .run(req);

        await check("name")
            .optional()
            .notEmpty().withMessage("El nombre no puede ir vacío")
            .run(req);

        await check("price")
            .optional()
            .isNumeric().withMessage("El precio debe ser numérico")
            .custom(value => value > 0).withMessage("El precio debe ser mayor a 0")
            .run(req);

        await check("availability")
            .optional()
            .isBoolean().withMessage("La disponibilidad debe ser true o false")
            .run(req);

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        const updates: { name?: string; price?: number; availability?: boolean } = {};
        if (req.body.name !== undefined) updates.name = req.body.name;
        if (req.body.price !== undefined) updates.price = req.body.price;
        if (req.body.availability !== undefined) updates.availability = req.body.availability;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "Envía al menos un campo para actualizar" });
        }

        await product.update(updates);
        return res.status(200).json(product);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error al actualizar el producto" });
    }

}

export const patchProducts = async (req: Request, res: Response) => {
    try {
        await check("id")
            .isInt({ min: 1 }).withMessage("El ID debe ser un entero positivo")
            .run(req);

        await check("availability")
            .exists().withMessage("La disponibilidad es obligatoria")
            .bail()
            .isBoolean().withMessage("La disponibilidad debe ser true o false")
            .run(req);

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const unexpectedFields = Object.keys(req.body ?? {}).filter(field => field !== "availability");
        if (unexpectedFields.length > 0) {
            return res.status(400).json({ message: "PATCH solo permite actualizar availability" });
        }

        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        await product.update({ availability: req.body.availability });
        return res.status(200).json(product);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error al actualizar la disponibilidad del producto" });
    }
}
