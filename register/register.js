
const form = document.getElementById('registerForm')

form.addEventListener("submit", async (e) => {
  e.preventDefault()
  
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    password: document.getElementById('password').value
  }

  try {
    const reponse = await fetch('https://crud-api-5f45.onrender.com/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    const result = await reponse.json()
    console.log(result);

    if(result.success){ 
      form.reset()
      window.location.href = '/login/login.html'
    }
  }

  catch (error) {
    console.error('Error:', error)
  }
})
