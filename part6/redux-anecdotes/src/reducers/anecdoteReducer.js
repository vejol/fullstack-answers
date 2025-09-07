import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    createAnecdote(state, action) {
      return state.concat(action.payload)
    },
    replaceAnecdote(state, action) {
      const modifiedAnecdote = action.payload
      return state
        .map((a) => (a.id !== modifiedAnecdote.id ? a : modifiedAnecdote))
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

export const voteAnecdote = (anecdote) => {
  return async (dispatch) => {
    const updatedAnecdote = await anecdoteService.update({
      ...anecdote,
      votes: anecdote.votes + 1,
    })
    dispatch(anecdoteSlice.actions.replaceAnecdote(updatedAnecdote))
  }
}

export const { createAnecdote } = anecdoteSlice.actions

export default anecdoteSlice.reducer
