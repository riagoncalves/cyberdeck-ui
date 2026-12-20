<script lang="ts">
  import './profile-card.css';

  type Status = 'online' | 'away' | 'offline';

  const STATUS_LABELS: Record<Status, string> = {
    online: 'Online',
    away: 'Away',
    offline: 'Offline',
  };

  interface Props {
    name: string;
    role: string;
    initials: string;
    status?: Status;
    stats?: { label: string; value: string }[];
  }

  let { name, role, initials, status = 'offline', stats = [] }: Props = $props();
</script>

<article class="cy-profile">
  <div class="cy-profile__avatar">
    <span class="cy-profile__initials" aria-hidden="true">{initials}</span>
    <span class="cy-profile__status cy-profile__status--{status}">
      <span class="cy-sr-only">{STATUS_LABELS[status]}</span>
    </span>
  </div>
  <div class="cy-profile__info">
    <h3 class="cy-profile__name">{name}</h3>
    <p class="cy-profile__role">{role}</p>
  </div>
  {#if stats.length > 0}
    <dl class="cy-profile__stats">
      {#each stats as stat (stat.label)}
        <div>
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      {/each}
    </dl>
  {/if}
</article>
