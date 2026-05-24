import { IsNotEmpty } from 'class-validator';

export class CreatePatientDTO {
    @IsNotEmpty()
    hn!: string;

    @IsNotEmpty()
    first_name!: string;

    @IsNotEmpty()
    last_name!: string;

    @IsNotEmpty()
    id_card!: string;
}