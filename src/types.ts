export interface IStrapiResponse<T> {
  data: T[];
  meta: Meta;
}

export interface IPosterFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface IFormats {
  large: IPosterFormat;
  small: IPosterFormat;
  medium: IPosterFormat;
  thumbnail: IPosterFormat;
}

export interface IPoster {
  id: number;
  documentId: string;
  name: string;
  alternativeText: null;
  caption: null;
  focalPoint: null;
  width: number;
  height: number;
  formats: IFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null;
  provider: string;
  provider_metadata: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export type TType = "Movie" | "Serial"

export interface IAnime {
  id: number;
  documentId: string;
  Title: string;
  Genre: string;
  ReleaseDate: string;
  Description: string;
  Producer: string;
  AgeLimit: number;
  Country: string;
  Music: string;
  Rating: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  InProcess: boolean;
  OriginalTitle: string;
  Studio: string;
  Type: TType;
  Poster: IPoster;
}

export interface IPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface Meta {
  pagination: IPagination;
}


