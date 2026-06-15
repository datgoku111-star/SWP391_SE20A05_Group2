import serviceService from '../services/serviceService.js';

class ServiceController {
	async getAll(req, res) {
		try {
			const services = await serviceService.getAll();
			return res.status(200).json(services);
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	}

	async getById(req, res) {
		try {
			const { id } = req.params;
			const service = await serviceService.getById(id);
			if (!service) return res.status(404).json({ message: 'Service not found' });
			return res.status(200).json(service);
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	}

	async create(req, res) {
		try {
			const { service_name, price } = req.body;
			if (!service_name || price == null) {
				return res.status(400).json({ message: 'Missing required fields' });
			}
			const created = await serviceService.create({ service_name, price });
			return res.status(201).json(created);
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	}

	async update(req, res) {
		try {
			const { id } = req.params;
			const { service_name, price } = req.body;
			const updated = await serviceService.update(id, { service_name, price });
			if (!updated) return res.status(404).json({ message: 'Service not found' });
			return res.status(200).json(updated);
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	}

	async remove(req, res) {
		try {
			const { id } = req.params;
			const deleted = await serviceService.remove(id);
			if (!deleted) return res.status(404).json({ message: 'Service not found' });
			return res.status(200).json({ message: 'Deleted successfully' });
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	}
}

export default new ServiceController();
