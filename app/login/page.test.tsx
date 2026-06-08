import { render, screen }
from '@testing-library/react'

import LoginPage
from './page'

jest.mock(

    'next/navigation',

    ()=>({

        useRouter(){

            return {

                push:jest.fn()

            }

        }

    })

)

describe(

    'LoginPage',

    ()=>{

        test(

            'ログイン画面表示',

            ()=>{

                render(
                    <LoginPage />
                )

                expect(

                    screen.getByText(
                        'ログイン'
                    )

                ).toBeInTheDocument()

            }

        )

    }

)