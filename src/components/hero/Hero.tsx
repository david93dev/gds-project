import { ArrowRight } from 'lucide-react';


const Hero = () => {
  return (
    <div className="relative w-full bg-neutral-950">
      <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <section className="relative z-1 mx-auto max-w-full">
        <div className="pointer-events-none absolute h-full w-full overflow-hidden opacity-50 [perspective:200px]">
          <div className="absolute inset-0 [transform:rotateX(35deg)]">
            <div className="pointer-events-none absolute inset-0 scale-[1.4] origin-center
  [background-image:conic-gradient(from_0deg_at_50%_50%,rgba(255,255,255,0.08)_0turn,transparent_.25turn,rgba(255,255,255,0.08)_.5turn,transparent_.75turn,rgba(255,255,255,0.08)_1turn)]
  animate-[spin_60s_linear_infinite]">
            </div>
            {/* <div className="animate-grid [inset:0%_0px] [margin-left:-50%] [height:300vh] [width:600vw] [transform-origin:100%_0_0] [background-image:linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_0)] [background-size:120px_120px] [background-repeat:repeat]"></div> */}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 to-transparent to-90%"></div>
        </div>
        <div className="z-10 mx-auto max-w-screen-xl gap-12 px-4 py-28 text-gray-600 md:px-8">
          <div className="mx-auto max-w-3xl space-y-5 text-center leading-5">
            <h1 className="font-geist group mx-auto w-fit rounded-3xl border-[2px] border-white/5 bg-gradient-to-tr from-zinc-300/5 via-gray-400/5 to-transparent px-5 py-2 text-sm text-gray-400">
              Mais de 25 anos no mercado
              <ArrowRight className="ml-2 inline h-4 w-4 duration-300 group-hover:translate-x-1" />
            </h1>
            <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-4xl tracking-tighter text-transparent md:text-6xl">
              Qualidade e Eficiência {' '}
              <span className="bg-gradient-to-r from-blue-300 to-gray-200 bg-clip-text text-transparent">
                em Tudo que Faz.
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              Software de produção para fábricas, software de vendas para o comércio e serviços de manutenção e redes, tudo em um parceiro confiável.
            </p>

            <div className="flex relative overflow-hidden p-[1.5px] ">

              <a
                href="#"
                className="bg-gradient-to-r from-blue-500 to-blue-900 items-center border border-blue-700 rounded-l-2xl
                     py-4 flex-1 text-center text-white hover:from-transparent hover:to-transparent hover:border hover:border-gray-700 sm:w-auto"
              >
                Fale no whatsapp
              </a>

              <a
                href="#"
                className=" rounded-r-2xl  flex-1  py-4 bg-gradient-to-l from-gray-600 to-gray-900 border border-gray-700
                     text-center text-white  hover:from-transparent hover:to-transparent hover:border-sky-700 sm:w-auto"
              >
                Saiba Mais  <ArrowRight className="ml-2 inline h-4 w-4 duration-300 group-hover:translate-x-2" />
              </a>

            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Hero