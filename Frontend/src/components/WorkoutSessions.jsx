import React from 'react'

const WorkoutSessions = () => {
  return (
    <section className='workout_session'>
       <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          Push your limits with our high-energy workout sessions designed to 
          burn fat, build strength, and improve endurance. Guided by expert 
          trainers, every session combines modern techniques with proven 
          fitness methods to help you achieve results faster and more effectively.
        </p>
        <img src="/img5.webp" alt="workout"/>
       </div>
       <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Explore our specialized bootcamps crafted to deliver maximum impact. 
          Whether your goal is weight loss, strength building, or flexibility, 
          we provide the perfect balance of motivation, discipline, and fun to 
          keep you on track.
        </p>
        <div className="bootcamps">
          <div>
            <h4>Strength & Conditioning</h4>
            <p>
              Enhance endurance and build lean muscle with structured workouts 
              that challenge every major muscle group.
            </p>
          </div>
          <div>
            <h4>HIIT & Cardio Blast</h4>
            <p>
              Burn maximum calories in minimum time with high-intensity 
              interval training designed to boost stamina and metabolism.
            </p>
          </div>
          <div>
            <h4>Yoga & Flexibility Training</h4>
            <p>
              Improve posture, reduce stress, and increase flexibility with 
              calming yoga sessions for all fitness levels.
            </p>
          </div>
          <div>
            <h4>Weight Loss Bootcamp</h4>
            <p>
              Shed extra pounds through a balanced mix of cardio, strength 
              training, and expert nutrition guidance for sustainable results.
            </p>
          </div>
        </div>
       </div>
    </section>
  )
}

export default WorkoutSessions
