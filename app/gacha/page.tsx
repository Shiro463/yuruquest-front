"use client";

import { useState } from "react";

export default function GachaPage(){

    const [result,setResult] =
        useState<any>(null);

    const [loading,setLoading] =
        useState(false);

    async function drawGacha(){

        setLoading(true);

        try{

            const token =
                localStorage.getItem(
                    "token"
                );

            const response =
                await fetch(
                    "http://localhost/api/gacha",
                    {
                        method:"POST",

                        headers:{
                            Accept:
                                "application/json",

                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            const data =
                await response.json();

            setResult(data);

        }catch(error){

            console.error(error);

        }finally{

            setLoading(false);

        }
    }

    return(

        <main
        className="
        min-h-screen
        bg-slate-900
        flex
        justify-center
        items-center
        p-6
        "
        >

        <div
        className="
        w-full
        max-w-xl
        bg-slate-800
        rounded-3xl
        shadow-2xl
        p-8
        text-white
        "
        >

        <h1
        className="
        text-4xl
        font-bold
        text-center
        mb-8
        "
        >

        ゆるQuestガチャ

        </h1>

        <button
        onClick={drawGacha}
        disabled={loading}
        className="
        w-full
        bg-pink-500
        hover:bg-pink-600
        transition
        rounded-xl
        py-4
        text-xl
        font-bold
        mb-8
        "
        >

        {
            loading
            ? "抽選中..."
            : "ガチャを引く"
        }

        </button>

        {

        result && (

        <div
        className="
        bg-slate-700
        rounded-2xl
        p-6
        border
        border-yellow-400
        "
        >

        <div
        className="
        text-yellow-300
        text-2xl
        font-bold
        mb-4
        "
        >

        ★★★★

        {
            result.obtained_card
            ?.rarity
        }

        </div>

        <h2
        className="
        text-3xl
        font-bold
        mb-3
        "
        >

        {
            result.obtained_card
            ?.name
        }

        </h2>

        <p className="mb-2">

        {

        result.obtained_card
        ?.prefecture

        }

        {" "}

        {

        result.obtained_card
        ?.city

        }

        </p>

        <p
        className="
        text-pink-300
        font-bold
        mb-4
        "
        >

        ATK

        {

        result.obtained_card
        ?.attack

        }

        {" "}

        DEF

        {

        result.obtained_card
        ?.defense

        }

        </p>

        <div
        className="
        border-t
        border-slate-500
        pt-4
        "
        >

        残り石:

        {

        result.remain_stone

        }

        </div>

        </div>

        )

        }

        </div>

        </main>

    );
}