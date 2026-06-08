"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage(){

    const router =
        useRouter();

    const [email,setEmail] =
        useState('');

    const [password,setPassword] =
        useState('');

    const [loading,setLoading] =
        useState(false);

    async function login(){

        setLoading(true);

        try{

            const response =
                await fetch(

                    'http://localhost/api/login',

                    {

                        method:'POST',

                        headers:{

                            'Content-Type':
                                'application/json',

                            Accept:
                                'application/json'

                        },

                        body:JSON.stringify({

                            email,
                            password

                        })

                    }

                );

            const data =
                await response.json();

            if(!response.ok){

                throw new Error(
                    data.message
                );

            }

            localStorage.setItem(

                'token',

                data.token

            );

            router.push(
                '/gacha'
            );

        }

        catch(error){

            alert(
                'ログイン失敗'
            );

        }

        finally{

            setLoading(false);

        }

    }

    return(

        <main
        className="
        min-h-screen
        bg-gradient-to-br
        from-slate-900
        via-purple-900
        to-slate-900
        flex
        items-center
        justify-center
        p-4
        "
        >

            <div
            className="
            w-full
            max-w-md
            bg-white/10
            backdrop-blur-lg
            rounded-3xl
            shadow-2xl
            p-8
            border
            border-white/20
            "
            >

                <h1
                className="
                text-white
                text-4xl
                font-bold
                text-center
                mb-8
                "
                >
                    ゆるQuest
                </h1>

                <div className="space-y-4">

                    <input
                    className="
                    w-full
                    p-4
                    rounded-xl
                    bg-slate-800
                    text-white
                    outline-none
                    "
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>
                        setEmail(
                            e.target.value
                        )
                    }
                    />

                    <input
                    className="
                    w-full
                    p-4
                    rounded-xl
                    bg-slate-800
                    text-white
                    outline-none
                    "
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>
                        setPassword(
                            e.target.value
                        )
                    }
                    />

                    <button
                    onClick={login}
                    disabled={loading}
                    className="
                    w-full
                    bg-pink-500
                    hover:bg-pink-600
                    rounded-xl
                    py-4
                    text-white
                    font-bold
                    transition
                    "
                    >

                        {

                        loading
                        ?

                        "ログイン中..."

                        :

                        "ログイン"

                        }

                    </button>

                </div>

            </div>

        </main>

    );

}