import React from 'react'
import img01 from '../assets/img/img-01.png'

function pixelgrade() {
  return (
	<div className='py-10'>
		<div className="container mx-auto max-w-[1320px] p-10"></div>
		<div>
			<img src={img01} alt="" />
		</div>
		<div>
			<h3>The unseen of spending three <br /> years at Pixelgrade</h3>
			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
			<a href="#"></a>
		</div>
	</div>
  )
}

export default pixelgrade