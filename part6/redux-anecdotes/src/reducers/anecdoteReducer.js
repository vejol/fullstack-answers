import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    createAnecdote(state, action) {
      return state.concat(action.payload)
    },
    voteAnecdote(state, action) {
      const id = action.payload
      const anecdote = state.find((a) => a.id === id)
      const modifiedAnecdote = { ...anecdote, votes: anecdote.votes + 1 }

      return state
        .map((a) => (a.id !== id ? a : modifiedAnecdote))
        .sort((a, b) => b.votes - a.votes)
    },
    setAnecdotes(state, action) {
      return action.payload
    },
  },
})

export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(anecdoteSlice.actions.setAnecdotes(anecdotes))
  }
}

export const appendAnecdote = (content) => {
  return async (dispatch) => {
    const anecdote = await anecdoteService.addNew(content)
    dispatch(anecdoteSlice.actions.createAnecdote(anecdote))
  }
}

export const { createAnecdote, voteAnecdote } = anecdoteSlice.actions

export default anecdoteSlice.reducer
