import React from 'react'
import LineWaves from '../components/LineWaves'
import GradientText from '@/components/GradientText'



const Landing = () => {
    return (
        <>
            <main className="h-screen bg-black w-full py-24 px-16 relative">
                <div className="absolute inset-0 z-10">
                    <LineWaves
                        speed={0.3}
                        innerLineCount={32}
                        outerLineCount={36}
                        warpIntensity={1}
                        rotation={-45}
                        edgeFadeWidth={0}
                        colorCycleSpeed={1}
                        brightness={0.2}
                        color1="#ff5eea"
                        color2="#ffffff"
                        color3="#da31a6"
                        enableMouseInteraction
                        mouseInfluence={0.8}
                    />
                </div>
                <div className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none p-20">
                    <div className="p-20 h-full w-full justify-center flex items-center gap-6">
                        <div className="flex items-start justify-start flex-col w-full h-full">
                            <h1 className='text-6xl text-white'>Unleash your creativity with</h1>
                            <h1 className='text-8xl  '>
                                <GradientText
                                    colors={["#f835ff", "purple", "#B497CF"]}
                                    animationSpeed={8}
                                    showBorder={false}
                                    className="custom-class"
                                >
                                    CodeCanvas
                                </GradientText>
                            </h1>
                        </div>
                        <div className="flex items-center justify-start flex-col w-full h-full ">
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Landing