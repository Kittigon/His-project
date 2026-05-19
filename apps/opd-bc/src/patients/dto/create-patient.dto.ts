import { IsNotEmpty } from 'class-validator';

export class CreatePatientDto {
    @IsNotEmpty()
    hn!: string;

    @IsNotEmpty()
    firstName!: string;

    @IsNotEmpty()
    lastName!: string;

    @IsNotEmpty()
    idCard!: string;
}