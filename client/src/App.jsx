import React from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { gql } from '@apollo/client'

const App = () => {

  const [name, setName] = React.useState("")
  const [age, setAge] = React.useState(0)
  const GET_USERS = gql`
  query GetUsers{
  getUsers{
    id
    name
    age
    isMarried
    }
}
  `


  const GET_BYID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`


  const CREATE_USER = gql`
 mutation CreateUser($name:String!,$age:Int!,$isMarried:Boolean!){
  createUser(name :$name,age:$age,isMarried:$isMarried){
  name
  }
 }
`
  const { data, error, loading } = useQuery(GET_USERS);
  // const { data, loading, error } = useQuery(GET_BYID, {
  //   variables: { id: "3" },
  // })


  const [createUser] = useMutation(CREATE_USER)

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>


  // const user = data?.getUserById

  // if (!user) return <p>User not found</p>


  const handleSubmit = async () => {
    createUser({
      variables: {
        name,
        age: Number(age),
        isMarried: false
      }
    })
  }
  return (
    <div>
      <h1>Users</h1>
      {
        data?.getUsers?.map(user => {
          return <div key={user.id}>
            <p>{user?.name}</p>
            <p>{user?.age}</p>
            <p>Is this person married? {user.isMarried ? "Yes" : "No"}</p>
          </div>
        })
      }
      {/* {data?.getUserById && (
        <div>
          <p>{data.getUserById.name}</p>
          <p>{data.getUserById.age}</p>
          <p>
            Is this person married?{" "}
            {data.getUserById.isMarried ? "Yes" : "No"}
          </p>
        </div>
      )} */}


      <div>
        <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
        <input type="number" onChange={(e) => setAge(e.target.value)} value={age} />
        <button onClick={handleSubmit}>Add</button>
      </div>

    </div>
  )
}

export default App