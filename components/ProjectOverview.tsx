'use client';

export default function ProjectOverview() {
  const projects = [
    {
      id: 1,
      name: 'Design System Redesign',
      status: 'on-track',
      dueDate: 'Nov 15',
      team: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      ],
      tasksCompleted: 24,
      tasksTotal: 38,
    },
    {
      id: 2,
      name: 'Mobile App Development',
      status: 'at-risk',
      dueDate: 'Nov 22',
      team: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      ],
      tasksCompleted: 12,
      tasksTotal: 45,
    },
    {
      id: 3,
      name: 'Marketing Website',
      status: 'on-track',
      dueDate: 'Nov 8',
      team: [
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      ],
      tasksCompleted: 42,
      tasksTotal: 48,
    },
    {
      id: 4,
      name: 'API Documentation',
      status: 'blocked',
      dueDate: 'Dec 1',
      team: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      ],
      tasksCompleted: 3,
      tasksTotal: 28,
    },
    {
      id: 5,
      name: 'User Research Study',
      status: 'on-track',
      dueDate: 'Nov 18',
      team: [
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      ],
      tasksCompleted: 18,
      tasksTotal: 32,
    },
  ];

  const activities = [
    {
      id: 1,
      user: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      action: 'completed',
      target: 'User authentication flow',
      project: 'Design System Redesign',
      time: '2m ago',
    },
    {
      id: 2,
      user: 'Marcus Lee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      action: 'commented on',
      target: 'API integration',
      project: 'Mobile App Development',
      time: '15m ago',
    },
    {
      id: 3,
      user: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      action: 'updated',
      target: 'Homepage redesign',
      project: 'Marketing Website',
      time: '1h ago',
    },
    {
      id: 4,
      user: 'James Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      action: 'created',
      target: 'Sprint planning document',
      project: 'User Research Study',
      time: '2h ago',
    },
    {
      id: 5,
      user: 'Lisa Zhang',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      action: 'uploaded',
      target: 'Design mockups',
      project: 'Mobile App Development',
      time: '3h ago',
    },
  ];

  const onTrack = projects.filter(p => p.status === 'on-track').length;
  const atRisk = projects.filter(p => p.status === 'at-risk').length;
  const blocked = projects.filter(p => p.status === 'blocked').length;

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="w-full h-full px-10 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[24px] leading-[1.2] text-[#08090a] mb-1 tracking-[-0.01em] font-medium">Overview</h1>
          <p className="text-[13px] leading-[1.5] text-[#6b7280]">Track your projects and team activity</p>
        </div>

        {/* Status Cards - Top */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {/* On Track Card */}
          <div className="rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] p-3 flex flex-col gap-3">
            {/* White inner box */}
            <div className="bg-white rounded-lg border border-[#e5e6e8] p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#6b7280]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-[10px] leading-[1.4] text-[#6b7280] font-medium uppercase tracking-[0.06em]">On track</span>
              </div>
              <div className="text-[36px] leading-[1] text-[#08090a] font-medium tracking-[-0.01em]">{onTrack}</div>
            </div>
            {/* Bottom info on grey background */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className="text-[13px] leading-[1.4] text-[#10b981] font-medium">5.2%</span>
              </div>
              <span className="text-[12px] leading-[1.4] text-[#8a8f98]">From last month</span>
            </div>
          </div>

          {/* At Risk Card */}
          <div className="rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] p-3 flex flex-col gap-3">
            {/* White inner box */}
            <div className="bg-white rounded-lg border border-[#e5e6e8] p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#6b7280]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span className="text-[10px] leading-[1.4] text-[#6b7280] font-medium uppercase tracking-[0.06em]">At risk</span>
              </div>
              <div className="text-[36px] leading-[1] text-[#08090a] font-medium tracking-[-0.01em]">{atRisk}</div>
            </div>
            {/* Bottom info on grey background */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#ef4444]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span className="text-[13px] leading-[1.4] text-[#ef4444] font-medium">2.4%</span>
              </div>
              <span className="text-[12px] leading-[1.4] text-[#8a8f98]">From last month</span>
            </div>
          </div>

          {/* Blocked Card */}
          <div className="rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] p-3 flex flex-col gap-3">
            {/* White inner box */}
            <div className="bg-white rounded-lg border border-[#e5e6e8] p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#f7f8f8] border border-[#e5e6e8] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#6b7280]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-[10px] leading-[1.4] text-[#6b7280] font-medium uppercase tracking-[0.06em]">Blocked</span>
              </div>
              <div className="text-[36px] leading-[1] text-[#08090a] font-medium tracking-[-0.01em]">{blocked}</div>
            </div>
            {/* Bottom info on grey background */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className="text-[13px] leading-[1.4] text-[#10b981] font-medium">1.8%</span>
              </div>
              <span className="text-[12px] leading-[1.4] text-[#8a8f98]">From last month</span>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-[1fr_380px] gap-10">

          {/* Left: Projects List */}
          <div>
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="text-[16px] leading-[1.3] text-[#08090a] font-medium tracking-[-0.01em]">Projects</h2>
              <span className="text-[12px] leading-[1.4] text-[#8a8f98]">{projects.length} total</span>
            </div>
            <div className="border border-[#e5e6e8] rounded-lg overflow-hidden">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`flex items-center gap-6 px-6 py-5 hover:bg-[#f7f8f8] transition-all cursor-pointer group ${index !== 0 ? 'border-t border-[#e5e6e8]' : ''
                    }`}
                >
                  {/* Status Indicator */}
                  <div className="flex-shrink-0">
                    <div
                      className={`w-2 h-2 rounded-full ${project.status === 'on-track'
                        ? 'bg-[#10b981]'
                        : project.status === 'at-risk'
                          ? 'bg-[#f59e0b]'
                          : 'bg-[#ef4444]'
                        }`}
                    />
                  </div>

                  {/* Project Name */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] leading-[1.4] text-[#08090a] font-medium group-hover:text-[#0066ff] transition-colors truncate tracking-[-0.01em]">
                      {project.name}
                    </h3>
                    <div className="text-[12px] leading-[1.4] text-[#8a8f98] mt-1">
                      {project.tasksCompleted} of {project.tasksTotal} tasks
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex-shrink-0 w-32">
                    <div className="h-1.5 bg-[#e5e6e8] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${project.status === 'on-track'
                          ? 'bg-[#10b981]'
                          : project.status === 'at-risk'
                            ? 'bg-[#f59e0b]'
                            : 'bg-[#ef4444]'
                          }`}
                        style={{ width: `${(project.tasksCompleted / project.tasksTotal) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Due Date */}
                  <div className="flex-shrink-0 w-20 text-right">
                    <div className="text-[12px] leading-[1.4] text-[#8a8f98] tabular-nums">
                      {project.dueDate}
                    </div>
                  </div>

                  {/* Team */}
                  <div className="flex-shrink-0">
                    <div className="flex -space-x-2">
                      {project.team.map((avatar, idx) => (
                        <div
                          key={idx}
                          className="w-7 h-7 rounded-full border-2 overflow-hidden bg-[#f7f8f8]"
                          style={{ borderColor: 'var(--color-white)' }}
                        >
                          <img
                            src={avatar}
                            alt="Team member"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Activity Feed */}
          <div>
            <h2 className="text-[16px] leading-[1.3] text-[#08090a] font-medium tracking-[-0.01em] mb-4">Recent activity</h2>
            <div className="border border-[#e5e6e8] rounded-lg p-6">
              <div className="space-y-6">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex gap-3.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-[#f7f8f8] flex-shrink-0">
                      <img
                        src={activity.avatar}
                        alt={activity.user}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] leading-[1.5] text-[#08090a]">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-[#6b7280]">{activity.action}</span>{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[12px] leading-[1.4] text-[#8a8f98]">{activity.project}</span>
                        <span className="text-[#d1d3d7]">•</span>
                        <span className="text-[12px] leading-[1.4] text-[#8a8f98] tabular-nums">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
