module.exports = function(requiredRoles){
  return function(req, res, next){
    const user = req.user || {};
    if (!user || !user.id) return res.status(401).json({ error: 'authentication required' });
    if (!requiredRoles || requiredRoles.length === 0) return next();
    if (requiredRoles.includes(user.role)) return next();
    return res.status(403).json({ error: 'forbidden' });
  }
}
