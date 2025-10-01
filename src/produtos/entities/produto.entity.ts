import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn, JoinTable } from "typeorm";
import { Categoria } from '../../categorias/entities/categoria.entity';


@Entity({name: "tb_produtos"})
export class Produto {

    @PrimaryGeneratedColumn()    
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    descricao: string

    @IsNotEmpty()
    @Column({type: 'int', nullable: false})
    quantidade: number

    @IsNotEmpty()
    @Column({type: 'decimal', nullable: false})
    valor: number

    @ManyToMany(() => Categoria, (categoria) => categoria.produtos)
    @JoinTable()
    categorias: Categoria[]

}