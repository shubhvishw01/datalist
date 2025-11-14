import React, { createContext, useState, useEffect } from 'react'

export const PostsContext = createContext()

export function PostsProvider({ children }){
  const [allPosts, setAllPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage] = useState(6)
  const [removedIds, setRemovedIds] = useState([])
  const [viewType, setViewType] = useState('grid')
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  // Fetch posts once
  useEffect(()=>{
    let mounted = true
    // show Loading... for 5 seconds then fetch and show
    setLoading(true)
    const timer = setTimeout(async ()=>{
      try{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await res.json()
        if(mounted){
          setAllPosts(data)
        }
      }catch(e){
        console.error(e)
      }finally{
        if(mounted) setLoading(false)
      }
    }, 5000)

    return ()=>{ mounted = false; clearTimeout(timer) }
  },[])

  // derive visible posts for current page considering removedIds and filling from next pages
  const getVisiblePosts = ()=>{
    // create array of posts excluding removed
    const filtered = allPosts.filter(p => !removedIds.includes(p.id))
    const startIdx = (currentPage - 1) * perPage
    // ensure page exists; if startIdx beyond length, move to last page
    const maxPage = Math.max(1, Math.ceil(filtered.length / perPage))
    const page = Math.min(currentPage, maxPage)
    const s = (page - 1) * perPage
    const slice = filtered.slice(s, s + perPage)
    return slice
  }

  const visiblePosts = getVisiblePosts()

  const totalPages = Math.max(1, Math.ceil(allPosts.filter(p => !removedIds.includes(p.id)).length / perPage))

  function goToPage(page){
    setCurrentPage(page)
  }

  function removePost(id){
    // remove id and ensure view has perPage items by keeping page same but posts will shift
    setRemovedIds(prev => {
      const next = [...prev, id]
      // after removal ensure page is still valid
      const filtered = allPosts.filter(p => !next.includes(p))
      const maxP = Math.max(1, Math.ceil(filtered.length / perPage))
      if(currentPage > maxP) setCurrentPage(maxP)
      return next
    })
  }

  function toggleView(){
    setViewType(v => v === 'grid' ? 'list' : 'grid')
  }

  function openFeedback(){
    setFeedbackOpen(true)
  }
  function closeFeedback(){
    setFeedbackOpen(false)
  }

  return (
    <PostsContext.Provider value={{
      allPosts, loading, currentPage, perPage, visiblePosts, totalPages,
      goToPage, removePost, viewType, toggleView,
      feedbackOpen, openFeedback, closeFeedback
    }}>
      {children}
    </PostsContext.Provider>
  )
}
