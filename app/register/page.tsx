"use client";

import { useState }
from "react";

import { useRouter }
from "next/navigation";

export default function RegisterPage(){

    const router =
        useRouter();

    const [name,setName] =
        useState('');

    const [email,setEmail] =
        useState('');

    const [password,setPassword] =
        useState('');

    const [loading,setLoading] =
        useState(false);

    const [errorMessage,setErrorMessage] =
        useState('');

    async function register(){

        setLoading(true);

        setErrorMessage('');

        try{

            const response =
                await fetch(

                    'http://3.90.255.217/api/register',

                    {

                        method:'POST',

                        headers:{

                            'Content-Type':
                                'application/json',

                            Accept:
                                'application/json'

                        },

                        body:JSON.stringify({

                            name,
                            email,
                            password

                        })

                    }

                );

            const data =
                await response.json();

            if(!response.ok){

                throw data;

            }

            localStorage.removeItem(
                'token'
            );

            alert(
                '登録成功！'
            );

            router.push(
                '/login'
            );

        }

        catch(error:any){

            console.error(
                error
            );

            if(
                error.errors?.email
            ){

                setErrorMessage(
                    error.errors.email[0]
                );

            }

            else if(
                error.errors?.name
            ){

                setErrorMessage(
                    error.errors.name[0]
                );

            }

            else{

                setErrorMessage(
                    error.message
                    ||
                    '登録失敗'
                );

            }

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
        via-indigo-900
        to-slate-900
        flex
        justify-center
        items-center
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
            border
            border-white/20
            p-8
            shadow-2xl
            "
            >

                <h1
                className="
                text-4xl
                text-white
                font-bold
                text-center
                mb-8
                "
                >
                    新規登録
                </h1>

                <div className="space-y-4">

                    <input
                    className="
                    w-full
                    p-4
                    rounded-xl
                    bg-slate-800
                    text-white
                    "
                    placeholder="name"
                    value={name}
                    onChange={(e)=>
                        setName(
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
                    "
                    placeholder="email"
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
                    "
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e)=>
                        setPassword(
                            e.target.value
                        )
                    }
                    />

                    <button
                    onClick={register}
                    disabled={loading}
                    className="
                    w-full
                    bg-emerald-500
                    hover:bg-emerald-600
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

                        "登録中..."

                        :

                        "登録"

                        }

                    </button>

                    {

                    errorMessage && (

                        <p
                        className="
                        text-red-400
                        text-sm
                        text-center
                        "
                        >

                            {errorMessage}

                        </p>

                    )

                    }

                </div>

            </div>

        </main>

    );

}