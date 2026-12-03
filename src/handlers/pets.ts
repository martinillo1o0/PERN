import Pets from "../models/Pets.model";
import { check, validationResult } from "express-validator";
import { Request, Response } from "express";

export const createPet = async (req: Request, res: Response) => {
    try {
        await check("usuario_id")
            .notEmpty().withMessage("El usuario es obligatorio")
            .isLength({ min: 1 }).withMessage("El ID tiene que ser maximo un numero")
            .run(req);

        await check("nombre")
            .notEmpty().withMessage("El nombre de la mascota no puede ir vacio")
            .isString().withMessage("El nombre debe ser texto")
            .run(req);

        await check("raza")
            .optional({ nullable: true })
            .isString().withMessage("La raza debe ser texto")
            .run(req);

        await check("color")
            .optional({ nullable: true })
            .isString().withMessage("El color debe ser texto")
            .isLength({ max: 50 }).withMessage("El color no puede superar los 50 caracteres")
            .run(req);

        await check("sexo")
            .optional({ nullable: true })
            .isString().withMessage("El sexo debe ser texto")
            .isLength({ max: 15 }).withMessage("El sexo no puede superar los 15 caracteres")
            .run(req);

        await check("fecha_nacimiento")
            .optional({ nullable: true })
            .isDate({ format: "YYYY-MM-DD", strictMode: true }).withMessage("La fecha debe tener el formato YYYY-MM-DD")
            .run(req);

        await check("peso_kg")
            .optional({ nullable: true })
            .isFloat({ min: 0.01, max: 999.99 }).withMessage("El peso debe ser un numero entre 0.01 y 999.99 kg")
            .run(req);

        await check("esterilizado")
            .optional({ nullable: true })
            .isBoolean().withMessage("El campo tiene que ser true o false")
            .isLength({ max: 10 }).withMessage("Esterilizado no puede superar los 10 caracteres")
            .run(req);

        await check("miedos")
            .optional({ nullable: true })
            .isString().withMessage("Los miedos deben ser texto")
            .run(req);

        await check("alergias")
            .optional({ nullable: true })
            .isString().withMessage("Las alergias deben ser texto")
            .run(req);

        await check("num_patas")
            .optional({ nullable: true })
            .isInt().withMessage("Tiene que ser un numero entero")
            .isLength({ min:0 , max: 10 }).withMessage("El numero de patas tiene que ser minimo en 0 y maximo en 10")
            .run(req);

        await check("notas_comportamiento")
            .optional({ nullable: true })
            .isString().withMessage("Las notas de comportamiento deben ser texto")
            .run(req);

        await check("url_foto")
            .optional({ nullable: true })
            .isString().withMessage('La url es de tipo cadena de texto por el momento')
            .isLength({ min:1, max: 255 }).withMessage("La URL de la foto no puede superar los 255 caracteres")
            .run(req);

        await check("tipo_mascota")
            .optional({ nullable: true })
            .isString().withMessage("El tipo de mascota debe ser texto")
            .isLength({ max: 80 }).withMessage("El tipo de mascota no puede superar los 80 caracteres")
            .run(req);

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const pet = await Pets.create(req.body);
        return res.status(201).json(pet);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error al crear la masacota" });
    }
}
