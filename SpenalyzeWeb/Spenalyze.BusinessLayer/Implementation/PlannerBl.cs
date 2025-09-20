

using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public class PlannerBl : IPlannerBl
    {
        private IPlannerRepository _plannerRepository;
        public PlannerBl(IPlannerRepository plannerRepository)
        {
            _plannerRepository = plannerRepository;
        }

        public async Task LoadPlans()
        {
            await _plannerRepository.LoadPlans(0);
        }
    }
}
