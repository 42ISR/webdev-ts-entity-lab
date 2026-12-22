export interface IStrapiResponse<T> {
  data: T[]
  meta: IMeta
}

export interface IMeta {
  pagination: IPagination
}

export interface IPagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}

export interface IPhotoFormat {
  ext: string
  url: string
  hash: string
  mime: string
  name: string
  path: string | null
  size: number
  width: number
  height: number
  sizeInBytes: number
}

export interface IPhoto {
  id: number
  documentId: string
  name: string
  alternativeText: string | null
  caption: string | null
  focalPoint: string | null
  width: number
  height: number
  formats?: {
    large?: IPhotoFormat
    small?: IPhotoFormat
    medium?: IPhotoFormat
    thumbnail?: IPhotoFormat
  }
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: string | null
  provider: string
  provider_metadata: string | null
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export interface IParrot {
  id: number
  documentId: string
  name: string
  age: number
  species: string
  color: string
  canTalk: boolean
  createdAt: string
  updatedAt: string
  publishedAt: string
  photo?: IPhoto | null
}

export type IParrotInput = Omit<
  IParrot,
  "id" | "documentId" | "createdAt" | "updatedAt" | "publishedAt" | "photo"
>