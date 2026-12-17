/** Short, recipe-specific food-safety lines. The welcome page explains why. */

export function plate(opts = {}) {
  const parts = []
  if (opts.poultry) parts.push('Poultry: 75°C in the thickest part if you can check, no pink, juices clear.')
  if (opts.pork) parts.push('Pork: no pink in the centre, piping hot.')
  if (opts.mince) parts.push('Mince: no pink left.')
  if (opts.oil) parts.push('Stay with hot oil. If it smokes, turn the hob off. Never pour water on an oil fire — cover the pan.')
  parts.push('Cool within 2 hours. Fridge at or below 5°C for up to 3 days, or freeze up to 3 months. Reheat until piping hot all through, only once.')
  if (opts.rice) parts.push('Rice: cool within 1 hour, then fridge for 1 day or freeze the same night. Reheat once until steaming. Never reheat rice twice.')
  if (opts.noodle) parts.push('Noodles: cool within 1 hour, fridge, eat the next day, reheat once until steaming.')
  if (opts.eggs) parts.push('Lion-mark eggs, kept in the fridge. Eat egg dishes the day you cook them, or within 2 days if cooled fast.')
  if (opts.extra) parts.push(opts.extra)
  return parts.join(' ')
}

export const i = (qty, item, p = 0) => ({ qty, item, p })
