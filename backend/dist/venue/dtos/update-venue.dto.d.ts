/// <reference types="node" />
export declare class UpdateVenueDto {
    name: String;
    place: String;
    cost: Number;
    contact: Number;
    image: {
        name: string;
        data: Buffer;
        contentType: string;
    };
}
