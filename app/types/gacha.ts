export type Card = {

  id:number

  name:string

  rarity:string

  attack:number

  defense:number

  city:string

  prefecture:string
}

export type GachaResponse = {

  result:string

  remain_stone:number

  obtained_card:Card
}