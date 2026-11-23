export type AuthDto = {
  username: string,
  password: string
}
export type LoginDto = {
  login: string,
  password: string
}

export type AuthResponseDto = {
    token: string
    type: string
    username: string
}