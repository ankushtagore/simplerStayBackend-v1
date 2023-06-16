const LegalServices = require('../path/to/your/LegalServices/model');
const express = require('express')
const router = express.Router();



// Get all legal services
router.get('/', async (req, res) => {
  try {
    const legalServices = await LegalServices.findAll();
    res.json(legalServices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch legal services' });
  }
});

// Get a specific legal service by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const legalService = await LegalServices.findByPk(id);
    if (legalService) {
      res.json(legalService);
    } else {
      res.status(404).json({ error: 'Legal service not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch legal service' });
  }
});

// Create a new legal service
router.post('/', async (req, res) => {
  const {
    property_id,
    owner_id,
    tenant_id,
    description,
    service_cost,
    invoice_date,
    payment_status,
    paid_date,
  } = req.body;

  try {
    const legalService = await LegalServices.create({
      property_id,
      owner_id,
      tenant_id,
      description,
      service_cost,
      invoice_date,
      payment_status,
      paid_date,
    });

    res.status(201).json(legalService);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create legal service' });
  }
});

// Update an existing legal service
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const {
    property_id,
    owner_id,
    tenant_id,
    description,
    service_cost,
    invoice_date,
    payment_status,
    paid_date,
  } = req.body;

  try {
    const legalService = await LegalServices.findByPk(id);
    if (legalService) {
      legalService.property_id = property_id;
      legalService.owner_id = owner_id;
      legalService.tenant_id = tenant_id;
      legalService.description = description;
      legalService.service_cost = service_cost;
      legalService.invoice_date = invoice_date;
      legalService.payment_status = payment_status;
      legalService.paid_date = paid_date;

      await legalService.save();
      res.json(legalService);
    } else {
      res.status(404).json({ error: 'Legal service not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update legal service' });
  }
});

// Delete a legal service
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const legalService = await LegalServices.findByPk(id);
    if (legalService) {
      await legalService.destroy();
      res.json({ message: 'Legal service deleted successfully' });
    } else {
      res.status(404).json({ error: 'Legal service not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete legal service' });
  }
});

module.exports = router;
