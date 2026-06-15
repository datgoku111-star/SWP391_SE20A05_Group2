import serviceDao from '../dao/serviceDao.js';

class ServiceService {
	async getAll() {
		return await serviceDao.getAll();
	}

	async getById(id) {
		return await serviceDao.getById(id);
	}

	async create(data) {
		return await serviceDao.create(data);
	}

	async update(id, data) {
		return await serviceDao.update(id, data);
	}

	async remove(id) {
		return await serviceDao.remove(id);
	}
}

export default new ServiceService();
