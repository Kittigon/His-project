import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePatientDTO {
    @ApiProperty({
        example: 'HN001',
        description: 'Hospital Number (Unique identifier)',
    })
    @IsNotEmpty()
    hn!: string;

    @ApiProperty({
        example: 'John',
        description: 'Patient first name',
    })
    @IsNotEmpty()
    first_name!: string;

    @ApiProperty({
        example: 'Doe',
        description: 'Patient last name',
    })
    @IsNotEmpty()
    last_name!: string;

    @ApiProperty({
        example: '1234567890123',
        description: 'Thai National ID Card number',
    })
    @IsNotEmpty()
    id_card!: string;
}