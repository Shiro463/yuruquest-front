type Props = {

  loading:boolean

  onClick:()=>void
}

export default function GachaButton({

  loading,

  onClick

}:Props){

  return(

    <button

      onClick={onClick}

      disabled={loading}

      className="

        w-full
        bg-pink-500
        hover:bg-pink-600
        disabled:bg-gray-500
        transition
        rounded-xl
        py-4
        text-xl
        font-bold

      "
    >

      {

        loading
        ? '抽選中...'
        : 'ガチャを引く'

      }

    </button>
  )
}