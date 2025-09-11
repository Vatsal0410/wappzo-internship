const loginForm = document.getElementById('loginForm')
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault()
  const data = {
    email: document.getElementById('email').value,
    password: document.getElementById('password').value
  }
  try {
    const reponse = await fetch('https://crud-api-5f45.onrender.com/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    const result = await reponse.json()
    console.log(result);

    if(result.token){
      localStorage.setItem('token', result.token)
      loginForm.reset()
      window.location.href = '/dashboard/dashboard.html'
    }
    else{
      alert('Login failed')
    }
  }
  catch (error) {
    console.error('Error:', error)
  }
})