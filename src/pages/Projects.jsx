// import { useGSAP } from '@gsap/react'
// import ProjectCard from '../components/projects/ProjectCard'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/all'


// const Projects = () => {

//   const projects = [{
//     image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
//     image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
//   }, {
//     image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
//     image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
//   }, {
//     image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
//     image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
//   },{
//     image1:"https://k72.ca/images/caseStudies/BAnQ_100TEMPS/BAnQ_100TEMPS_v1_photo1.jpg?w=1920&s=a63538b33ec3db79b20fc949cb8587b8",
//     image2:"https://k72.ca/images/caseStudies/BAnQ_100TEMPS/BAnQ_100TEMPS_v1_photo4.jpg?w=1024&s=3ac87bf02f1dac0db0394d719713660b"
//   },{
//     image1:"https://k72.ca/images/caseStudies/COUP_FUMANT/CF_planches_horizontales_1920.jpg?w=1920&s=58aefdd20160fb04f3f5af2d5abcb975",
//     image2:"https://k72.ca/images/caseStudies/PME-MTL/PME-MTL_Featured.jpg?w=1200&h=1920&s=b6128a058cfa913791364f5d8814e9a8"
//   },{
//     image1:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_featuredimage.jpg?w=1200&h=1920&s=c86341652b80401c3475b081a3e44024",
//     image2:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_typos.jpg?w=1920&s=efcf460fc31775d3cc482bf05cef8d4c"
//   },{
//     image1:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_megan.jpg?w=1920&s=e611161a28de360c392799620ac77a3a",
//     image2:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_8affiches.jpg?w=1920&s=c27221b885613540b276bdf08606c7e1"

//   }
// ]


//   gsap.registerPlugin(ScrollTrigger)


//   useGSAP(function () {
//     gsap.from('.hero', {
//       height: '100px',
//       stagger: {
//         amount: 0.4
//       },
//       scrollTrigger: {
//         trigger: '.lol',
//         start: 'top 100%',
//         end: 'top -150%',
//         scrub: true
//       }
//     })
//   })

//   return (
//     <div className='lg:p-4 p-2 mb-[100vh]'>
//       <div className=' pt-[45vh]'>
//         <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projects</h2>
//       </div>
//       <div className='-lg:mt-20 lol'>
//         {projects.map(function (elem, idx) {
//           return <div key={idx} className='hero w-full lg:h-212.5 mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
//             <ProjectCard image1={elem.image1} image2={elem.image2} />
//           </div>
//         })}

//       </div>
//     </div>
//   )
// }

// export default Projects



import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Projects = () => {

  const projects = [
    {
      image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
      image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
    },
    {
      image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
      image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
    },
    {
      image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
      image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
    },
    {
      image1: "https://k72.ca/images/caseStudies/BAnQ_100TEMPS/BAnQ_100TEMPS_v1_photo1.jpg?w=1920&s=a63538b33ec3db79b20fc949cb8587b8",
      image2: "https://k72.ca/images/caseStudies/BAnQ_100TEMPS/BAnQ_100TEMPS_v1_photo4.jpg?w=1024&s=3ac87bf02f1dac0db0394d719713660b"
    },
    {
      image1: "https://k72.ca/images/caseStudies/COUP_FUMANT/CF_planches_horizontales_1920.jpg?w=1920&s=58aefdd20160fb04f3f5af2d5abcb975",
      image2: "https://k72.ca/images/caseStudies/PME-MTL/PME-MTL_Featured.jpg?w=1200&h=1920&s=b6128a058cfa913791364f5d8814e9a8"
    },
    {
      image1:"https://k72.ca/images/caseStudies/FRUITE/Fruite_video_plage_thumbnail.jpg?w=1920&h=1200&fit=crop&s=a6ce212c19863d3299ea7c90b523a705",
      image2:"https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/LAMAJEURE_Close-Up--03.jpg?w=720&h=960&fit=crop&s=a245075e53d233031c94056d8d9e0d53"
    }
  ,{
    image1:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_featuredimage.jpg?w=1200&h=1920&s=c86341652b80401c3475b081a3e44024",
    image2:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_typos.jpg?w=1920&s=efcf460fc31775d3cc482bf05cef8d4c"
  },{
    image1:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_megan.jpg?w=1920&s=e611161a28de360c392799620ac77a3a",
    image2:"https://k72.ca/images/caseStudies/Opto_Reseau_Brand/OPTO_singleimage_8affiches.jpg?w=1920&s=c27221b885613540b276bdf08606c7e1"
}]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() => {
    gsap.utils.toArray('.hero').forEach((el) => {
      gsap.from(el, {
        scaleY: 0,
        transformOrigin: 'top',
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 30%',
          scrub: true
        }
      })
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh]'>

      <div className='pt-[45vh]'>
        <h2 className='relative z-10 font-[font2] text-black lg:text-[9.5vw] text-7xl uppercase'>
  Projects
</h2>
      </div>

      <div className='lg:-mt-20'>
        {projects.map((elem, idx) => (
          <div
            key={idx}
            className='hero w-full lg:h-125 mb-4'
          >
            <ProjectCard
              image1={elem.image1}
              image2={elem.image2}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Projects