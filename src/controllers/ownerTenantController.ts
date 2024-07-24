const ownerTenantMappingService = require('../services/ownerTenantMappingService');

exports.create = async (req, res) => {
  try {
    const result = await ownerTenantMappingService.create(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.read = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await ownerTenantMappingService.read(id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedOwnerTenantMapping = await ownerTenantMappingService.update(id, req.body);
    res.json(updatedOwnerTenantMapping);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.softDelete = async (req, res) => {
  try {
    const id = req.params.id;
    await ownerTenantMappingService.softDelete(id);
    res.json({ message: 'OwnerTenantMapping soft deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.restore = async (req, res) => {
  try {
    const id = req.params.id;
    const restoredOwnerTenantMapping = await ownerTenantMappingService.restore(id);
    res.json(restoredOwnerTenantMapping);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
