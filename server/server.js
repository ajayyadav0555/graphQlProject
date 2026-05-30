import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";


const users = [
    {
        id: "1",
        name: "A",
        age: 20,
        isMarried: false
    },
    {
        id: "2",
        name: "B",
        age: 30,
        isMarried: false
    },
    {
        id: "3",
        name: "C",
        age: 40,
        isMarried: true
    },
]
const typeDefs = `

    type Query{
        getUsers:[User],
        getUserById(id:ID!):User
    }

    type Mutation{
        createUser(name:String!,age:Int!,isMarried:Boolean!):User
    }


    type User{
        id: ID,
        name:String,
        age:Int,
        isMarried: Boolean
    }
`


const resolvers = {
    Query: {
        getUsers: () => {
            return users
        },
        getUserById: (parents, args) => {
            return users.find(user => user.id === args.id)
        }
    },
    Mutation: {
        createUser: (parents, args) => {
            const { name, age, isMarried } = args;
            const newUser = {
                id: users.length + 1,
                name, age, isMarried
            }
            users.push(newUser)
            return newUser
        }
    }
}
const server = new ApolloServer({
    typeDefs,
    resolvers
})


const { url } = await startStandaloneServer(server, { listen: { port: 4000 } })


console.log(`🚀 Server ready at: ${url}`);