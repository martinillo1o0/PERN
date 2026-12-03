import {
    Table,
    Column,
    Model,
    DataType,
    PrimaryKey,
    AutoIncrement
} from "sequelize-typescript";

@Table({
    tableName: "Pets",
    timestamps: false
})

class Pets extends Model {

    @PrimaryKey
    @AutoIncrement
    @Column({
        type: DataType.INTEGER
    })
    mascota_id: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    usuario_id: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false
    })
    nombre: string;

    @Column({
        type: DataType.STRING(100)
    })
    raza: string;

    @Column({
        type: DataType.STRING(50)
    })
    color: string;

    @Column({
        type: DataType.STRING(15)
    })
    sexo: string;

    @Column({
        type: DataType.DATEONLY
    })
    fecha_nacimiento: Date;

    @Column({
        type: DataType.DECIMAL(5,2)
    })
    peso_kg: number;

    @Column({
        type: DataType.STRING(10)
    })
    esterilizado: string;

    @Column({
        type: DataType.TEXT
    })
    miedos: string;

    @Column({
        type: DataType.TEXT
    })
    alergias: string;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 4
    })
    num_patas: number;

    @Column({
        type: DataType.TEXT
    })
    notas_comportamiento: string;

    @Column({
        type: DataType.STRING(255)
    })
    url_foto: string;

    @Column({
        type: DataType.STRING(80)
    })
    tipo_mascota: string;
}

export default Pets;