export const TOUR_PATH = '/tour/'

export function isMobileTourViewport() {
  return window.matchMedia('(max-width: 767px)').matches
}

export function openTourExperience() {
  if (isMobileTourViewport()) {
    window.location.assign(TOUR_PATH)
    return true
  }
  return false
}
