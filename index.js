import express from 'express'
const app = express()
const port = 2004

app.set('view engine', 'hbs');
app.set('views', 'src/views');

app.use('/assets', express.static('src/assets'))

// req => dari client ke server
// res => dari server ke client

// JIKA DENGAN FILE HBS/HTML YANG KITA BUAT DENGAN RENDER =========================================>

app.get('/contact', (req, res) => {
  res.render('contact')
})

app.get('/detail-project', (req, res) => {
  res.render('detail-project')
})

app.get('/home', (req, res) => {
  res.render('index')
})

app.get('/myproject', (req, res) => {
  res.render('myproject')
})

// DETAIL PROJECT =======================================================>
app.get('/detail-project', (req, res) => {
  res.render('myproject')
})

// JIKA DENGAN FILE HBS YANG KITA BUAT DENGAN RENDER ========================================>

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
