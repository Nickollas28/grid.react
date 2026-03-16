import styled from "styled-components"

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px;
`

const Card = styled.div`
  border: 2px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }
`

const Img = styled.img`
  width: 100%;
  display: block;
`

function GridImagens(){

  const imagens = [
    "https://picsum.photos/300?1",
    "https://picsum.photos/300?2",
    "https://picsum.photos/300?3",
    "https://picsum.photos/300?4",
    "https://picsum.photos/300?5",
    "https://picsum.photos/300?6"
  ]

  return(

    <Grid>

      {imagens.map((img, index)=>(
        <Card key={index}>
          <Img src={img}/>
        </Card>
      ))}

    </Grid>

  )

}

export default GridImagens