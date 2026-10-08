export type ProductDto = {
    id?: number,
    name: string,
    description: string,
    price: number
}

export type ResponseProductsDto = {
  totalPages: number,
  totalElements: number,
   size: number,
  content: ProductDto[],
  number: number,
  sort: {
    empty:  boolean,
    sorted: boolean,
    nsorted: boolean
  },
  pageable: {
    offset: number,
    sort: {
      empty: boolean,
      sorted: boolean,
      unsorted: boolean
    },
    pageNumber: number,
    pageSize: number,
    paged: boolean,
    unpaged: boolean
  },
  first: boolean,
  last: boolean,
  numberOfElements: number,
  empty: boolean
}