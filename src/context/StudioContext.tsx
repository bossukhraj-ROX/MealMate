import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react'
import { cuisineIndexById, showcaseCuisines } from '../data/showcase'
import { openTourExperience } from '../lib/tour'

type StudioContextValue = {
  path: string
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  modalCuisineId: string | null
  openCuisine: (id: string) => void
  closeCuisine: () => void
  tourOpen: boolean
  openTour: () => void
  closeTour: () => void
  activeIndex: number
  setActiveIndex: Dispatch<SetStateAction<number>>
  dropdownOpen: boolean
  setDropdownOpen: (open: boolean) => void
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ path, children }: { path: string; children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [modalCuisineId, setModalCuisineId] = useState<string | null>(null)
  const [tourOpen, setTourOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])
  const closeCuisine = useCallback(() => setModalCuisineId(null), [])
  const closeTour = useCallback(() => setTourOpen(false), [])

  const openCuisine = useCallback((id: string) => {
    const index = cuisineIndexById(id)
    if (index >= 0) setActiveIndex(index)
    setModalCuisineId(id)
    setTourOpen(false)
    setDrawerOpen(false)
    setDropdownOpen(false)
  }, [])

  const openTour = useCallback(() => {
    setDrawerOpen(false)
    setDropdownOpen(false)
    setModalCuisineId(null)
    if (openTourExperience()) return
    setTourOpen(true)
  }, [])

  useEffect(() => {
    setDrawerOpen(false)
    setDropdownOpen(false)
    setTourOpen(false)
  }, [path])

  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen)
    document.body.classList.toggle('modal-open', Boolean(modalCuisineId) || tourOpen)
    return () => {
      document.body.classList.remove('drawer-open', 'modal-open')
    }
  }, [drawerOpen, modalCuisineId, tourOpen])

  useEffect(() => {
    const cuisine = showcaseCuisines[activeIndex]
    if (!cuisine) return
    document.documentElement.style.setProperty('--glow-1', cuisine.glow[0])
    document.documentElement.style.setProperty('--glow-2', cuisine.glow[1])
    document.documentElement.style.setProperty('--glow-3', cuisine.glow[2])
  }, [activeIndex])

  const value = useMemo(
    () => ({
      path,
      drawerOpen,
      openDrawer,
      closeDrawer,
      modalCuisineId,
      openCuisine,
      closeCuisine,
      tourOpen,
      openTour,
      closeTour,
      activeIndex,
      setActiveIndex,
      dropdownOpen,
      setDropdownOpen,
    }),
    [
      path,
      drawerOpen,
      openDrawer,
      closeDrawer,
      modalCuisineId,
      openCuisine,
      closeCuisine,
      tourOpen,
      openTour,
      closeTour,
      activeIndex,
      dropdownOpen,
    ],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const value = useContext(StudioContext)
  if (!value) throw new Error('useStudio must be used within StudioProvider')
  return value
}
